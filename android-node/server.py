#!/usr/bin/env python3
"""Colin AI Node - local Android status agent.

This starter agent listens only on 127.0.0.1. It exposes read-only status
information and does not accept remote commands or run customer workloads.
"""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import platform
import time

HOST = "127.0.0.1"
PORT = 8765

class NodeHandler(BaseHTTPRequestHandler):
    def send_json(self, payload, status=200):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "https://colindivunode.github.io")
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path == "/health":
            self.send_json({"ok": True, "service": "colin-android-node"})
            return
        if self.path == "/status":
            self.send_json({
                "name": "Colin Android Node",
                "status": "online",
                "device": platform.machine(),
                "system": platform.system().lower(),
                "python": platform.python_version(),
                "time": time.strftime("%Y-%m-%d %H:%M:%S"),
            })
            return
        self.send_json({"error": "not_found"}, 404)

    def log_message(self, fmt, *args):
        # Keep the Termux screen quiet; requests remain read-only.
        pass

if __name__ == "__main__":
    server = ThreadingHTTPServer((HOST, PORT), NodeHandler)
    print(f"Colin Android Node listening at http://{HOST}:{PORT}")
    print("Read-only endpoints: /health and /status")
    print("Press Ctrl+C to stop.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping Colin Android Node...")
    finally:
        server.server_close()

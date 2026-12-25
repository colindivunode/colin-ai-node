#!/usr/bin/env python3
"""Colin AI Node - read-only Android device monitor.

Binds only to loopback. It does not accept remote commands, execute jobs,
mine cryptocurrency, or expose the phone to the public internet.
"""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import os
import platform
import shutil
import time

HOST = "127.0.0.1"
PORT = 8765
STARTED = time.time()

def memory_stats():
    total = available = None
    try:
        with open("/proc/meminfo", "r", encoding="utf-8") as f:
            values = {}
            for line in f:
                key, value = line.split(":", 1)
                values[key] = int(value.strip().split()[0]) * 1024
        total = values.get("MemTotal")
        available = values.get("MemAvailable", values.get("MemFree"))
    except (OSError, ValueError, IndexError):
        try:
            page = os.sysconf("SC_PAGE_SIZE")
            total = os.sysconf("SC_PHYS_PAGES") * page
            available = os.sysconf("SC_AVPHYS_PAGES") * page
        except (ValueError, OSError, AttributeError):
            pass
    return {
        "memory_total_mb": round(total / 1048576, 1) if total else None,
        "memory_available_mb": round(available / 1048576, 1) if available else None,
    }

def device_stats():
    usage = shutil.disk_usage(os.path.expanduser("~"))
    stats = memory_stats()
    stats.update({
        "storage_total_gb": round(usage.total / 1073741824, 2),
        "storage_free_gb": round(usage.free / 1073741824, 2),
        "uptime_seconds": round(time.time() - STARTED),
    })
    return stats

class NodeHandler(BaseHTTPRequestHandler):
    def send_json(self, payload, status=200):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "https://colindivunode.github.io")
        self.send_header("Access-Control-Allow-Methods", "GET, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "https://colindivunode.github.io")
        self.send_header("Access-Control-Allow-Methods", "GET, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_GET(self):
        if self.path == "/health":
            self.send_json({"ok": True, "service": "colin-android-node"})
            return
        if self.path == "/status":
            payload = {
                "name": "Colin Android Node",
                "status": "online",
                "device": platform.machine(),
                "system": platform.system().lower(),
                "python": platform.python_version(),
                "time": time.strftime("%Y-%m-%d %H:%M:%S"),
            }
            payload.update(device_stats())
            self.send_json(payload)
            return
        self.send_json({"error": "not_found"}, 404)

    def log_message(self, fmt, *args):
        pass

if __name__ == "__main__":
    server = ThreadingHTTPServer((HOST, PORT), NodeHandler)
    print(f"Colin Android Node listening at http://{HOST}:{PORT}")
    print("Read-only endpoints: /health and /status")
    print("This service is local-only; do not expose it to the internet.")
    print("Press Ctrl+C to stop.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping Colin Android Node...")
    finally:
        server.server_close()

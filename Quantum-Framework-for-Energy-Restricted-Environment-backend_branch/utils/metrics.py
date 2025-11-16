import time
import psutil
import os
import csv
import threading

def measure(func, *args, **kwargs):
    """Measure function execution time and CPU usage during execution"""
    process = psutil.Process()
    
    # Collect CPU samples during execution
    cpu_samples = []
    stop_flag = False
    
    def sample_cpu():
        """Sample CPU usage in background"""
        while not stop_flag:
            try:
                # Get the CPU percentage used by this process
                cpu_pct = process.cpu_percent(interval=0.001)
                if cpu_pct > 0:
                    cpu_samples.append(cpu_pct)
                time.sleep(0.001)
            except:
                pass
    
    # Start sampling thread
    sample_thread = threading.Thread(target=sample_cpu, daemon=True)
    sample_thread.start()
    
    start_time = time.perf_counter()
    
    # Execute the function
    result = func(*args, **kwargs)
    
    end_time = time.perf_counter()
    stop_flag = True
    sample_thread.join(timeout=0.5)
    
    elapsed_time = round(end_time - start_time, 4)
    
    # Calculate average CPU usage from samples
    if cpu_samples:
        avg_cpu = sum(cpu_samples) / len(cpu_samples)
    else:
        # Fallback: use system-wide CPU measurement
        avg_cpu = psutil.cpu_percent(interval=0.1) * 0.1  # Scale down system CPU
    
    avg_cpu = round(min(avg_cpu, 100.0), 5)
    
    return result, elapsed_time, avg_cpu

def log_performance(file, data):
    header = ["Scenario","Algorithm","Columns","Time(s)","CPU%","Eavesdropped","Detected"]
    exists = os.path.exists(file)
    with open(file, "a", newline="") as f:
        writer = csv.writer(f)
        if not exists:
            writer.writerow(header)
        writer.writerow(data)

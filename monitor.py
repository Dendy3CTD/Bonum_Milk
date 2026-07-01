import serial
import threading
import tkinter as tk

# ===== ПОРТ =====
PORT = "/dev/serial/by-id/usb-Silicon_Labs_CP2102_USB_to_UART_Bridge_Controller_0001-if00-port0"
BAUD = 9600

ser = serial.Serial(PORT, BAUD, timeout=1)

# ===== ДАННЫЕ =====
temp_value = "0.0"

# ===== ЧТЕНИЕ SERIAL =====
def read_serial():
    global temp_value

    while True:
        try:
            line = ser.readline().decode(errors="ignore").strip()

            if line.startswith("TEMP:"):
                temp_value = line.replace("TEMP:", "")
                temp_label.config(text=f"{temp_value} °C")

        except:
            pass

# ===== ОТПРАВКА =====
def send(cmd):
    print("SEND:", cmd)
    ser.write((cmd + "\n").encode())

# ===== UI =====
root = tk.Tk()
root.title("ESP32 MILK SYSTEM")
root.geometry("500x350")   # 👈 БОЛЬШОЕ ОКНО

# ===== ЗАГОЛОВОК =====
title = tk.Label(root, text="MILK TANK CONTROL", font=("Arial", 20, "bold"))
title.pack(pady=15)

# ===== ТЕМПЕРАТУРА =====
temp_label = tk.Label(root, text="0.0 °C", font=("Arial", 40))
temp_label.pack(pady=20)

# ===== КНОПКИ КОНТЕЙНЕР =====
btn_frame = tk.Frame(root)
btn_frame.pack(pady=20)

# ===== КНОПКА ОТКРЫТЬ =====
btn_open = tk.Button(
    btn_frame,
    text="ОТКРЫТЬ ПЛОМБУ",
    bg="green",
    fg="white",
    font=("Arial", 14),
    width=18,
    height=3,
    command=lambda: send("OPEN")
)
btn_open.grid(row=0, column=0, padx=20)

# ===== КНОПКА ЗАКРЫТЬ =====
btn_close = tk.Button(
    btn_frame,
    text="ЗАКРЫТЬ ПЛОМБУ",
    bg="red",
    fg="white",
    font=("Arial", 14),
    width=18,
    height=3,
    command=lambda: send("CLOSE")
)
btn_close.grid(row=0, column=1, padx=20)

# ===== ПОТОК =====
threading.Thread(target=read_serial, daemon=True).start()

root.mainloop()
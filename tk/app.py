import tkinter as tk
from tkinter import ttk, messagebox, filedialog
import random
from datetime import datetime

def pick(a): return random.choice(a)

BANK = {
    "who": [
        "a father and son",
        "a quiet volunteer",
        "a family carrying forward an old promise",
        "a Gifnar descendant with sleeves rolled up",
        "a kid learning what strength is for",
    ],
    "where": [
        "a busy food bank",
        "a community center before sunrise",
        "a warehouse echoing with gratitude",
    ],
    "service": [
        "sorted food with care and speed",
        "packed bags for families they would never meet",
        "lifted boxes like they were prayers with handles",
    ],
    "virtue": ["steadiness", "compassion", "humility", "gratitude"],
    "challenge": [
        "even when hands were sore",
        "even when nobody was watching",
        "even when it would have been easier to skip",
    ],
    "payoff": [
        "and somewhere, a family ate dinner with less worry.",
        "and the legacy became real in the smallest motions.",
        "and a child learned that greatness is mostly showing up.",
    ],
    "gifnar": [
        "Steel may win battles—service wins the war against time.",
        "A legacy isn’t a name you inherit. It’s a choice you repeat.",
    ],
    "warmFX": [
        "It wasn’t dramatic. It was just right.",
        "No spotlight—just steady hands and a willing heart.",
    ],
}

def build_story(tone="warm", length="short", who="", where="", service="", virtue="", custom_line=""):
    W = who.strip() or pick(BANK["who"])
    P = where.strip() or pick(BANK["where"])
    S = service.strip() or pick(BANK["service"])
    V = virtue.strip() or pick(BANK["virtue"])
    C = pick(BANK["challenge"])
    payoff = pick(BANK["payoff"])

    opener = pick(BANK["warmFX"])
    flavor = pick(BANK["gifnar"])

    parts_short = [
        opener,
        f"In {P}, {W} {S}—a simple act of {V}.",
        custom_line.strip() if custom_line.strip() else "",
        payoff
    ]
    parts_long = [
        opener,
        f"In {P}, {W} {S} {C}.",
        f"Love looked like ordinary effort, repeated on purpose—{V} in motion.",
        custom_line.strip() if custom_line.strip() else "",
        flavor,
        payoff
    ]

    story = "\n\n".join([p for p in (parts_long if length != "short" else parts_short) if p])
    return story

class App(tk.Tk):
    def __init__(self):
        super().__init__()
        self.title("Gifnar Legacy — Moment Generator")
        self.geometry("820x560")

        top = ttk.Frame(self, padding=10)
        top.pack(fill="x")

        ttk.Label(top, text="Tone").grid(row=0, column=0, sticky="w")
        self.tone = ttk.Combobox(top, values=["warm"], state="readonly")
        self.tone.set("warm")
        self.tone.grid(row=0, column=1, padx=6)

        ttk.Label(top, text="Length").grid(row=0, column=2, sticky="w", padx=(14,0))
        self.length = ttk.Combobox(top, values=["short", "long"], state="readonly")
        self.length.set("short")
        self.length.grid(row=0, column=3, padx=6)

        form = ttk.Frame(self, padding=(10,0,10,10))
        form.pack(fill="x")

        self.who = self._field(form, "Who", 0)
        self.where = self._field(form, "Where", 1)
        self.service = self._field(form, "Service", 2)
        self.virtue = self._field(form, "Virtue", 3)
        self.custom = self._field(form, "Custom line", 4)

        btns = ttk.Frame(self, padding=(10,0,10,10))
        btns.pack(fill="x")

        ttk.Button(btns, text="Generate", command=self.generate).pack(side="left")
        ttk.Button(btns, text="Copy", command=self.copy).pack(side="left", padx=8)
        ttk.Button(btns, text="Save .txt", command=self.save).pack(side="left")

        box = ttk.Frame(self, padding=10)
        box.pack(fill="both", expand=True)

        self.text = tk.Text(box, wrap="word", font=("Arial", 12))
        self.text.pack(fill="both", expand=True)

        self.generate()

    def _field(self, parent, label, row):
        ttk.Label(parent, text=label).grid(row=row, column=0, sticky="w")
        ent = ttk.Entry(parent, width=80)
        ent.grid(row=row, column=1, sticky="we", padx=8, pady=2)
        parent.columnconfigure(1, weight=1)
        return ent

    def generate(self):
        story = build_story(
            tone=self.tone.get(),
            length=self.length.get(),
            who=self.who.get(),
            where=self.where.get(),
            service=self.service.get(),
            virtue=self.virtue.get(),
            custom_line=self.custom.get(),
        )
        self.text.delete("1.0", "end")
        self.text.insert("1.0", story)

    def copy(self):
        txt = self.text.get("1.0", "end").strip()
        if not txt:
            return
        self.clipboard_clear()
        self.clipboard_append(txt)
        messagebox.showinfo("Copied", "Story copied to clipboard!")

    def save(self):
        txt = self.text.get("1.0", "end").strip()
        if not txt:
            return
        default = f"gifnar-legacy-{datetime.now().strftime('%Y%m%d-%H%M%S')}.txt"
        path = filedialog.asksaveasfilename(defaultextension=".txt", initialfile=default,
                                            filetypes=[("Text files", "*.txt")])
        if not path:
            return
        with open(path, "w", encoding="utf-8") as f:
            f.write(txt)
        messagebox.showinfo("Saved", "Saved successfully!")

if __name__ == "__main__":
    App().mainloop()

import os
from datetime import date
from functools import wraps
from dotenv import load_dotenv
from flask import Flask, flash, redirect, render_template, request, session, url_for
load_dotenv()
app=Flask(__name__)
app.secret_key=os.getenv("SECRET_KEY", "local-dev-only-change-me")
VALID_NAME=os.getenv("VALID_NAME", "").strip()
VALID_BIRTHDAY=os.getenv("VALID_BIRTHDAY", "").strip()
SPORTS=["Cricket", "Football", "Basketball", "Hockey", "Tennis"]
FRIENDS=["Esha", "Kali", "Shivangi", "Shivangi sis"]
def login_required(fn):
    @wraps(fn)
    def wrapped(*a, **kw):
        if not session.get("authenticated"): return redirect(url_for("index"))
        return fn(*a, **kw)
    return wrapped
@app.route("/", methods=["GET", "POST"])
def index():
    if request.method=="POST":
        name=request.form.get("name", "").strip(); birthday=request.form.get("birthday", "").strip()
        if not VALID_NAME or not VALID_BIRTHDAY:
            flash("The site hasn't been configured yet. Please try again later.", "error")
        else:
            try: date.fromisoformat(birthday)
            except ValueError: flash("Please enter a valid birthday.", "error")
            else:
                if name.casefold()==VALID_NAME.casefold() and birthday==VALID_BIRTHDAY:
                    session.clear(); session["authenticated"]=True; session["name"]=name
                    return redirect(url_for("sports"))
                flash("Those details don't match. Give it another try ♡", "error")
    return render_template("index.html")
@app.route("/sports", methods=["GET", "POST"])
@login_required
def sports():
    if request.method=="POST":
        choice=request.form.get("sport", "")
        if choice not in SPORTS: flash("Please choose one of the options.", "error")
        elif choice!="Hockey": flash("You lie! ☁️ Try again.", "error")
        else: session["sport"]=choice; return redirect(url_for("friends"))
    return render_template("sports.html", options=SPORTS)
@app.route("/friends", methods=["GET", "POST"])
@login_required
def friends():
    if "sport" not in session: return redirect(url_for("sports"))
    if request.method=="POST":
        choice=request.form.get("friend", "")
        if choice not in FRIENDS: flash("Please choose one of the options.", "error")
        else: session["friend"]=choice; return redirect(url_for("result"))
    return render_template("friends.html", options=FRIENDS)
@app.route("/result")
@login_required
def result():
    if "friend" not in session: return redirect(url_for("friends"))
    return render_template("result.html", name=session.get("name", ""), friend=session["friend"])
@app.route("/restart", methods=["POST"])
def restart(): session.clear(); return redirect(url_for("index"))
if __name__=="__main__": app.run(host="0.0.0.0", port=int(os.getenv("PORT", "5000")), debug=False)

from flask import Flask, request, jsonify, session
from flask_cors import CORS
from flask_bcrypt import Bcrypt
import mysql.connector

app = Flask(__name__)
app.secret_key = "job_tracker_secret_key"

app.config["SESSION_COOKIE_SAMESITE"] = "Lax"
app.config["SESSION_COOKIE_SECURE"] = False

CORS(
    app,
    supports_credentials=True,
    origins=["http://localhost:5173"]
)

bcrypt = Bcrypt(app)

# =========================
# DATABASE CONNECTION FIX
# =========================
def get_db():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="$Divya@1010",
        database="job_tracker"
    )


def require_login():
    return "user_id" in session


@app.route("/")
def home():
    return "Job Tracker API Running"


# =========================
# REGISTER
# =========================
@app.route("/api/register", methods=["POST"])
def register():
    data = request.json

    db = get_db()
    cursor = db.cursor()

    cursor.execute(
        "SELECT id FROM users WHERE email=%s",
        (data.get("email"),)
    )

    if cursor.fetchone():
        cursor.close()
        db.close()
        return jsonify({"message": "Email already exists"}), 400

    hashed_password = bcrypt.generate_password_hash(
        data.get("password")
    ).decode("utf-8")

    cursor.execute(
        """
        INSERT INTO users (username, email, password)
        VALUES (%s, %s, %s)
        """,
        (data.get("username"), data.get("email"), hashed_password)
    )

    db.commit()
    cursor.close()
    db.close()

    return jsonify({"message": "User registered successfully"})


# =========================
# LOGIN
# =========================
@app.route("/api/login", methods=["POST"])
def login():
    data = request.json

    db = get_db()
    cursor = db.cursor(dictionary=True)

    cursor.execute(
        "SELECT * FROM users WHERE email=%s",
        (data.get("email"),)
    )

    user = cursor.fetchone()
    cursor.close()
    db.close()

    if not user:
        return jsonify({"message": "User not found"}), 401

    if not bcrypt.check_password_hash(user["password"], data.get("password")):
        return jsonify({"message": "Invalid password"}), 401

    session["user_id"] = user["id"]
    session["username"] = user["username"]
    session["email"] = user["email"]

    return jsonify({"user": user})


# =========================
# LOGOUT
# =========================
@app.route("/api/logout")
def logout():
    session.clear()
    return jsonify({"message": "Logged out"})


# =========================
# ME
# =========================
@app.route("/api/me")
def me():
    if not require_login():
        return jsonify({"user": None})

    return jsonify({
        "user": {
            "id": session["user_id"],
            "username": session["username"],
            "email": session["email"]
        }
    })


# =========================
# GET APPLICATIONS
# =========================
@app.route("/api/applications", methods=["GET"])
def get_applications():
    if not require_login():
        return jsonify({"error": "Unauthorized"}), 401

    db = get_db()
    cursor = db.cursor(dictionary=True)

    cursor.execute(
        """
        SELECT *
        FROM applications
        WHERE user_id=%s
        ORDER BY id DESC
        """,
        (session["user_id"],)
    )

    data = cursor.fetchall()

    cursor.close()
    db.close()

    return jsonify(data)


# =========================
# ADD APPLICATION
# =========================
@app.route("/api/applications", methods=["POST"])
def add_application():
    if not require_login():
        return jsonify({"error": "Unauthorized"}), 401

    data = request.json

    db = get_db()
    cursor = db.cursor()

    cursor.execute(
        """
        INSERT INTO applications
        (user_id, company, role, status, applied_on, location, job_url, notes)
        VALUES (%s,%s,%s,%s,%s,%s,%s,%s)
        """,
        (
            session["user_id"],
            data.get("company"),
            data.get("role"),
            data.get("status"),
            data.get("applied_on"),
            data.get("location"),
            data.get("job_url"),
            data.get("notes")
        )
    )

    db.commit()
    cursor.close()
    db.close()

    return jsonify({"message": "Application added"})


# =========================
# UPDATE APPLICATION
# =========================
@app.route("/api/applications/<int:id>", methods=["PUT"])
def update_application(id):
    if not require_login():
        return jsonify({"error": "Unauthorized"}), 401

    data = request.json

    db = get_db()
    cursor = db.cursor()

    cursor.execute(
        """
        UPDATE applications
        SET company=%s, role=%s, status=%s,
            applied_on=%s, location=%s, job_url=%s, notes=%s
        WHERE id=%s AND user_id=%s
        """,
        (
            data.get("company"),
            data.get("role"),
            data.get("status"),
            data.get("applied_on"),
            data.get("location"),
            data.get("job_url"),
            data.get("notes"),
            id,
            session["user_id"]
        )
    )

    db.commit()
    cursor.close()
    db.close()

    return jsonify({"message": "Application updated"})


# =========================
# DELETE APPLICATION
# =========================
@app.route("/api/applications/<int:id>", methods=["DELETE"])
def delete_application(id):
    if not require_login():
        return jsonify({"error": "Unauthorized"}), 401

    db = get_db()
    cursor = db.cursor()

    cursor.execute(
        "DELETE FROM applications WHERE id=%s AND user_id=%s",
        (id, session["user_id"])
    )

    db.commit()
    cursor.close()
    db.close()

    return jsonify({"message": "Application deleted"})


# =========================
# STATS DASHBOARD
# =========================
@app.route("/api/applications/stats")
def dashboard_stats():
    if not require_login():
        return jsonify({"error": "Unauthorized"}), 401

    db = get_db()
    cursor = db.cursor(dictionary=True)

    user_id = session["user_id"]

    cursor.execute("SELECT COUNT(*) AS total FROM applications WHERE user_id=%s", (user_id,))
    total = cursor.fetchone()["total"]

    cursor.execute("SELECT COUNT(*) AS applied FROM applications WHERE user_id=%s AND status='Applied'", (user_id,))
    applied = cursor.fetchone()["applied"]

    cursor.execute("SELECT COUNT(*) AS shortlisted FROM applications WHERE user_id=%s AND status='Shortlisted'", (user_id,))
    shortlisted = cursor.fetchone()["shortlisted"]

    cursor.execute("SELECT COUNT(*) AS interview FROM applications WHERE user_id=%s AND status='Interview Scheduled'", (user_id,))
    interview = cursor.fetchone()["interview"]

    cursor.execute("SELECT COUNT(*) AS offer FROM applications WHERE user_id=%s AND status='Offer Received'", (user_id,))
    offer = cursor.fetchone()["offer"]

    cursor.execute("SELECT COUNT(*) AS rejected FROM applications WHERE user_id=%s AND status='Rejected'", (user_id,))
    rejected = cursor.fetchone()["rejected"]

    cursor.close()
    db.close()

    return jsonify({
        "total": total,
        "applied": applied,
        "shortlisted": shortlisted,
        "interview": interview,
        "offer": offer,
        "rejected": rejected
    })


# =========================
# FILTER BY STATUS
# =========================
@app.route("/api/applications/by-status/<status>")
def get_by_status(status):
    if not require_login():
        return jsonify({"error": "Unauthorized"}), 401

    db = get_db()
    cursor = db.cursor(dictionary=True)

    cursor.execute(
        """
        SELECT *
        FROM applications
        WHERE user_id=%s AND status=%s
        ORDER BY id DESC
        """,
        (session["user_id"], status)
    )

    data = cursor.fetchall()

    cursor.close()
    db.close()

    return jsonify(data)


if __name__ == "__main__":
    app.run(debug=True)
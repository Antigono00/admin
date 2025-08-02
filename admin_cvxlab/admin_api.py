#!/usr/bin/env python3
import sqlite3
import time
from flask import Flask, request, jsonify
from flask_cors import CORS  # Add CORS support

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Connect to the test DB
conn = sqlite3.connect("/root/telegram_bot/bot.db", check_same_thread=False)
cursor = conn.cursor()

# Add any missing columns if they don't exist
def ensure_columns_exist():
    existing_columns = cursor.execute("PRAGMA table_info(pending_cashouts)").fetchall()
    column_names = [col[1] for col in existing_columns]
    
    required_columns = {
        'tx_hash': 'TEXT',
        'updated_at': 'FLOAT',
        'notes': 'TEXT'
    }
    
    for column, type_ in required_columns.items():
        if column not in column_names:
            try:
                cursor.execute(f"ALTER TABLE pending_cashouts ADD COLUMN {column} {type_}")
                print(f"Added column: {column}")
            except sqlite3.OperationalError as e:
                print(f"Error adding column {column}: {e}")
    
    conn.commit()

# First ensure the table exists with basic schema
cursor.execute("""
CREATE TABLE IF NOT EXISTS pending_cashouts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT,
    tcorvax_amount INTEGER,
    cvx_address TEXT,
    status TEXT DEFAULT 'pending',
    created_at FLOAT
)
""")
conn.commit()

# Then add any missing columns
ensure_columns_exist()

def get_timestamp():
    """Get current timestamp"""
    return time.time()

@app.route("/api/pending_cashouts", methods=["GET"])
def get_pending_cashouts():
    """Get all cashout requests, with an optional status filter"""
    try:
        status = request.args.get('status', 'pending')
        
        if status == 'all':
            cursor.execute("""
                SELECT id, user_id, tcorvax_amount, cvx_address, status, 
                       COALESCE(tx_hash, '') as tx_hash,
                       created_at,
                       COALESCE(updated_at, created_at) as updated_at,
                       COALESCE(notes, '') as notes
                FROM pending_cashouts
                ORDER BY created_at DESC
            """)
        else:
            cursor.execute("""
                SELECT id, user_id, tcorvax_amount, cvx_address, status,
                       COALESCE(tx_hash, '') as tx_hash,
                       created_at,
                       COALESCE(updated_at, created_at) as updated_at,
                       COALESCE(notes, '') as notes
                FROM pending_cashouts
                WHERE status=?
                ORDER BY created_at DESC
            """, (status,))
        
        rows = cursor.fetchall()

        data = []
        for r in rows:
            data.append({
                "id": r[0],
                "user_id": r[1],
                "tcorvax_amount": r[2],
                "cvx_address": r[3],
                "status": r[4],
                "tx_hash": r[5],
                "created_at": r[6],
                "updated_at": r[7],
                "notes": r[8]
            })
        return jsonify(data), 200
    except Exception as e:
        print("Error fetching pending_cashouts:", e)
        return jsonify({"error": "Failed to fetch pending cashouts", "details": str(e)}), 500

@app.route("/api/update_cashout_status/<int:cashout_id>", methods=["POST"])
def update_cashout_status(cashout_id):
    """
    Update the status of a cashout request
    Expects JSON: { 
        "status": "approved" | "rejected",
        "tx_hash": string (optional),
        "notes": string (optional)
    }
    """
    try:
        payload = request.json
        status = payload.get("status")
        tx_hash = payload.get("tx_hash")
        notes = payload.get("notes")

        if not status or status not in ["approved", "rejected"]:
            return jsonify({"error": "Invalid status. Must be 'approved' or 'rejected'"}), 400

        # First check if the cashout exists and is in pending state
        cursor.execute("""
            SELECT status FROM pending_cashouts WHERE id=?
        """, (cashout_id,))
        
        result = cursor.fetchone()
        if not result:
            return jsonify({"error": f"Cashout with ID {cashout_id} not found"}), 404
        
        if result[0] != "pending":
            return jsonify({"error": f"Cashout {cashout_id} is already {result[0]}"}), 400

        # Update the cashout status
        update_query = """
            UPDATE pending_cashouts
            SET status=?, updated_at=?
        """
        params = [status, get_timestamp()]

        # Add tx_hash if provided
        if tx_hash:
            update_query += ", tx_hash=?"
            params.append(tx_hash)

        # Add notes if provided
        if notes:
            update_query += ", notes=?"
            params.append(notes)

        update_query += " WHERE id=?"
        params.append(cashout_id)

        cursor.execute(update_query, params)
        conn.commit()

        return jsonify({
            "success": True,
            "message": f"Cashout {cashout_id} has been {status}"
        }), 200

    except Exception as e:
        print(f"Error updating cashout {cashout_id}:", e)
        conn.rollback()  # Rollback any changes in case of error
        return jsonify({
            "error": "Failed to update cashout status",
            "details": str(e)
        }), 500

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=6000, debug=True)

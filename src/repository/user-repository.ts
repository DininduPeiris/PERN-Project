import pool from "../config/db.js";
import { UserRequestDto } from "../types/interfaces/requests/user-dto.js";

class UserRepository {
  async getAllUsers() {
    const result = await pool.query("SELECT * FROM users");
    return result.rows;
  }

  async getUserById(id: number) {
    const result = await pool.query("SELECT * FROM users WHERE id=$1", [id]);
    return result.rows[0];
  }

  async createUser(request: UserRequestDto) {
    const result = await pool.query(
      "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *",
      [request.name, request.email],
    );
    return result.rows[0];
  }

  async updateUser(id: number, request: UserRequestDto) {
    const result = await pool.query(
      "UPDATE users SET name = $1, email = $2 WHERE id = $3 RETURNING *",
      [request.name, request.email, id],
    );
    return result.rows[0];
  }

  async deleteUser(id: number) {
    const result = await pool.query(
      "DELETE FROM users WHERE id = $1 RETURNING *",
      [id],
    );
    return result.rows[0];
  }
  
}

export const userRepository = new UserRepository();

import { client } from '../../database/index.js';
import { User } from './user.type.js';

export class UserRepository {
  async getAllUsers(): Promise<User[]> {
    const res = await client.query('SELECT * FROM users');
    return res.rows;
  }

  async getUserById(id: number): Promise<User | null> {
    const res = await client.query('SELECT * FROM users WHERE id = $1', [id]);
    return res.rows[0] || null;
  }

  async createUser(user: User): Promise<User> {
    const res = await client.query(
      'INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *',
      [user.name, user.email],
    );
    return res.rows[0];
  }
}

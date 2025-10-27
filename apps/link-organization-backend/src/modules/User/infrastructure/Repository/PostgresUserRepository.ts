import { Pool } from "pg";
import { User } from "../../domain/User";
import { UserRepository } from "../../domain/UserRepository";
import { UserId } from "../../domain/ValueObjects/UserId";
import { UserName } from "../../domain/ValueObjects/UserName";
import { UserEmail } from "../../domain/ValueObjects/UserEmail";
import { UserCreateAt } from "../../domain/ValueObjects/UserCreateAt";

type PostgresUser = {
    id: string;
    name: string;
    email: string;
    createAt: Date;
}

export class PostgressUserRepository implements UserRepository {
    private client: Pool;

    constructor(databaseUrl: string) {
        this.client = new Pool({
            connectionString: databaseUrl,
        })
    }

    async create(user: User): Promise<void> {
        const query = {
            text: 'INSERT INTO users (id, name, email) VALUES ($1, $2, $3)',
            values: [user.id.value, user.name.value, user.email.value]        
        }
        await this.client.query(query);
    }

    async getAll(): Promise<User[]> {
        const query = {
            text: 'SELECT * FROM users'     
        }
        const result = await this.client.query<PostgresUser>(query);

        return result.rows.map((row: PostgresUser) => {
            return new User(
                new UserId(row.id), 
                new UserName(row.name), 
                new UserEmail(row.email), 
                new UserCreateAt(row.createAt)
            );
        });
    }

    async getOneById(userId: UserId): Promise<User | null> {
        const query = {
            text: 'SELECT * FROM users WHERE id = $1',
            values: [userId.value]     
        }
        const result = await this.client.query<PostgresUser>(query);

        if (result.rows.length === 0) {
            return null;
        }

        const row  = result.rows[0]
        
        return new User(
            new UserId(row.id), 
            new UserName(row.name), 
            new UserEmail(row.email), 
            new UserCreateAt(row.createAt)
        );

    }

    async edit(user: User): Promise<void> {
        const query = {
            text: 'UPDATE users SET id = $1, name = $2, email = $3',
            values: [user.id.value, user.name.value, user.email.value]        
        }
        await this.client.query(query);

    }

    async delete(userId: UserId): Promise<void> {
        const query = {
            text: 'DELETE FROM users WHERE id = $1',
            values: [userId.value]        
        }
        await this.client.query(query);
    }
}
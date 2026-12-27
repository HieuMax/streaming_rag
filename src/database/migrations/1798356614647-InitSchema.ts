import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1798356614647 implements MigrationInterface {

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TYPE user_role AS ENUM ('agent', 'manager');
      CREATE TYPE ticket_status AS ENUM ('open', 'in_progress', 'resolved');

      CREATE TABLE users (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        email text NOT NULL UNIQUE,
        password_hash text NOT NULL,
        role user_role NOT NULL
      );

      CREATE TABLE devices (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        serial_number text NOT NULL UNIQUE,
        model text NOT NULL
      );

      CREATE TABLE tickets (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        source text NOT NULL,
        external_id text NOT NULL,
        subject text NOT NULL,
        status ticket_status NOT NULL DEFAULT 'open',
        device_id uuid REFERENCES devices(id),
        assignee_id uuid REFERENCES users(id),
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now(),
        UNIQUE (source, external_id)
      );
      CREATE INDEX tickets_status_created_idx ON tickets (status, created_at DESC, id);
      CREATE INDEX tickets_assignee_idx ON tickets (assignee_id);

      CREATE TABLE ticket_messages (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        ticket_id uuid NOT NULL REFERENCES tickets(id) ON DELETE CASCADE,
        author text NOT NULL CHECK (author IN ('customer', 'agent')),
        body text NOT NULL,
        created_at timestamptz NOT NULL DEFAULT now()
      );
      CREATE INDEX ticket_messages_ticket_idx ON ticket_messages (ticket_id, created_at);
    `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE ticket_messages;
      DROP TABLE tickets;
      DROP TABLE devices;
      DROP TABLE users;

      DROP TYPE ticket_status;
      DROP TYPE user_role;
    `);
  }

}

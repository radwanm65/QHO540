declare module "better-sqlite3-session-store" {
    import session from "express-session";
    import Database from "better-sqlite3";

    interface SqliteStoreOptions {
        client: Database.Database;
        expired?: {
            clear?: boolean;
            intervalMs?: number;
        };
    }

    interface SqliteStore extends session.Store {}

    interface SqliteStoreConstructor {
        new (options: SqliteStoreOptions): SqliteStore;
    }

    function SqliteStoreFactory(
        session: typeof import("express-session")
    ): SqliteStoreConstructor;

    export = SqliteStoreFactory;
}
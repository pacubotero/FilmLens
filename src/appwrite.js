import { Client, TablesDB, Query, ID } from "appwrite";

const PROJECT_ID  = import.meta.env.VITE_APPWRITE_PROJECT_ID;
const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const TABLE_ID    = import.meta.env.VITE_APPWRITE_TABLE_ID;
const ENDPOINT    = import.meta.env.VITE_APPWRITE_ENDPOINT;

const client = new Client()
    .setEndpoint(ENDPOINT)
    .setProject(PROJECT_ID);

const tables = new TablesDB(client);

export const updateSearchCount = async (searchTerm, movie) => {
    // 1. Check if the search term already exists in the database
    try {
        const list = await tables.listRows({
            databaseId: DATABASE_ID,
            tableId: TABLE_ID,
            queries: [Query.equal("searchTerm", searchTerm)],
        });

        // 2. If it does, update the count
        if (list.rows.length > 0) {
            const row = list.rows[0];
            await tables.updateRow({
                databaseId: DATABASE_ID,
                tableId: TABLE_ID,
                rowId: row.$id,
                data: { count: row.count + 1 },
            });
        }
        // 3. If it doesn't, create a new row
        else {
            await tables.createRow({
                databaseId: DATABASE_ID,
                tableId: TABLE_ID,
                rowId: ID.unique(),
                data: {
                    searchTerm,
                    count: 1,
                    movie_id: movie.id,
                    poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
                }
            });
        }
    } catch (error) {
        console.error("Error updating search count:", error);
    }
}

export const getTrendingMovies = async () => {
    try {
        const list = await tables.listRows({
            databaseId: DATABASE_ID,
            tableId: TABLE_ID,
            queries: [Query.limit(5), Query.orderDesc("count")],
        });
        return list.rows;
    
    } catch (error) {
        console.error("Error fetching trending movies:", error);
    }
}
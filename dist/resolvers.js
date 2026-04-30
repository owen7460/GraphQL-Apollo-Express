// import db from "./db/conn.js";
// import { ObjectId } from "mongodb";
const resolvers = {
    Query: {
        hello: () => "hello",
        books: () => [
            { title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
            { title: "1984", author: "George Orwell" },
            { title: "To Kill a Mockingbird", author: "Harper Lee" },
        ],
    },
};
export default resolvers;
//# sourceMappingURL=resolvers.js.map
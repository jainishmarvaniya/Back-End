import { Link } from "react-router-dom";
function Home(){
    return(
    <>
        <h1>Welcome to the Library</h1>
        <p>Browse and manage your book collection.</p>

        <div>
            <p>View all books in the library.</p>
            <button>View Books</button>
        </div>

        <div>
            <p>Add a new book to the library.</p>
            <button onClick={'http://localhost:3000/add/book'}>Add Book</button>
        </div>

        <div>
            <p>Update an existing book's details.</p>
            <button onClick={'http://localhost:3000/update/book/:id'}>Update Book</button>  
        </div>

    </>
    )
    
}
export default Home;
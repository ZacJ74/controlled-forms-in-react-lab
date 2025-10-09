import { useState } from 'react';

const Bookshelf = () => {
    // 2. Define the initial state
    const [books, setBooks] = useState([
        { title: 'Fourth Wing', author: 'Rebecca Yarros' },
        { title: 'The Lion, the Witch and the Wardrobe', author: 'C.S. Lewis' },
    ]);

    const [newBook, setNewBook] = useState({
        title: '',
        author: '',
    });

    // 3a. Create handleInputChange event handler
    const handleInputChange = (event) => {
        // Destructure 'name' and 'value' from the input field that triggered the event
        const { name, value } = event.target;

        // Update the newBook state using the previous state (prevNewBook)
        setNewBook(prevNewBook => ({
            ...prevNewBook,          // Copy existing title/author values
            [name]: value,           // Dynamically update the specific field ('title' or 'author')
        }));
    };

    // 3b. Create handleSubmit event handler
    const handleSubmit = (event) => {
        // 1. Stop the default form submission action
        event.preventDefault();

        // 2. Update the books list: Create a new array that includes all existing books
        //    PLUS the new book from the form (newBook)
        setBooks([...books, newBook]);

        // 3. Reset the newBook state to clear the form fields
        setNewBook({
            title: '',
            author: '',
        });
    };


    return (
        <div className="bookshelfDiv">
            <div className="formDiv">
                <h3>Add a Book</h3>

                {/* 4. Form creation */}
                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="title">Title:</label>
                        <input
                            id="title"
                            name="title"
                            type="text"
                            value={newBook.title} // Controlled input: value comes from state
                            onChange={handleInputChange} // Controlled input: updates state on change
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="author">Author:</label>
                        <input
                            id="author"
                            name="author"
                            type="text"
                            value={newBook.author} // Controlled input: value comes from state
                            onChange={handleInputChange} // Controlled input: updates state on change
                            required
                        />
                    </div>
                    <button type="submit">Add Book to Shelf</button>
                </form>

            </div>

            <div className="bookCardsDiv">
                {/* 5. Map through your books to display them */}
                {books.map((book, index) => (
                    <div key={index} className="bookCard">
                        <h4>{book.title}</h4>
                        <p>Author: {book.author}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Bookshelf;
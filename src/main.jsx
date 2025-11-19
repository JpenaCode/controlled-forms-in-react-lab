import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)





import { useState } from 'react';

  const Bookshelf = () => {
    const [books, setBooks] = useState([
      { title: 'Fourth Wing', author: 'Rebecca Yarros' },
      { title: 'The Lion, the Witch and the Wardrobe', author: 'C.S. Lewis' },
    ]);

    const [newBook, setNewBook] = useState({ title: '', author: '' }); // i set an empty object so i can place the new book title and author

    const handleInputChange = (event) => {
      const { name, value } = event.target; // we set the value of the input with the datapoints of name and value. when we type in the input the text will have a name and value
      setNewBook({ ...newBook, [name]: value }); 
      // here we refrence the set state of setNewBook and the argument is an object. that object is made up of ...newBook and [name]: value
      // ...newBook tells the app that whenever the user wants to add a new book we want apply the properties of newBook to that new book (title, author)
      // [name]: value is a shorthand that says that each input have a variable. they would be [name='title'] and [name='author'], then each becomes the value of each input


      // "[name]: value" is a shorthand for the following
      //const handleTitleChange = (event) => {
      //setNewBook({ ...newBook, title: event.target.value });
      //};
      //const handleAuthorChange = (event) => {
      //setNewBook({ ...newBook, author: event.target.value });
      //};

      event.preventDefault(); // this makes it so the page doesn't refresh

      const title = newBook.title; // this is the new value for the book's title when you want to submit
      const author = newBook.author; // this is the new value for the new book's author when you want to submit

      const addBook = { title, author }; // we make a new variable called addBook and we call on the new title and author because it's in the scope of the handleSubmit. this is an object
      setBooks([addBook, ...books]);  // here we're calling on the set state of the books and places the new book at the beginnig of the array
      setNewBook({ title: '', author: '' }); //this calls on the setNewBook and makes the state an empty array, this makes inside of the inputs empty strings
    };

    return (
      <div className="bookshelfDiv"> {/*wrap the html below and give it the className of bookshelfDiv*/}
        <div className="formDiv">
          <h3>Add a Book</h3>


          {/* we call on the handleSubmit which will include the text from the title input and the author input*/}
          <form onSubmit={handleSubmit}>


            <label htmlFor="title">Title:</label>
            {/* htmlFor allows us to use input, textbox, etc from html into react */}
            <input id="title" name="title" type="text" value={newBook.title} onChange={handleInputChange}/>
            {/* the input has an id and name to be able to use as a data point. The type of input is text */}
            {/* the value for this input will be newBook.title */}
          
            <label htmlFor="author">Author:</label>
            {/* htmlFor allows us to use input, textbox, etc from html into react */}
            <input id="author" name="author" type="text" value={newBook.author} onChange={handleInputChange} />
            {/* the input has an id and name to be able to use as a data point. The type of input is text */}
            {/* the value for this input will be newBook.author */}

            <button type="submit">Add Book</button>
            {/* submit button */}
          </form>
        </div>

        <div className="bookCardsDiv">
        {/* map over the books array and display each book */}
        {books.map((book) => (

         // the div gets the class name of bookCard and the key is the title of the book we filter out and want to display within the scope of the div
          <div className="bookCard" key={book.title}>

            {/* bellow we use html and the value of the book we want to display */}
            <h2>{book.title}</h2>
            <p>by {book.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

  export default Bookshelf;

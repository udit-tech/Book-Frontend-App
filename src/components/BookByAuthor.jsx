import useFetch from "../useFetch"

const BookByAuthor = ({ author }) => {

  const { data, loading, error } = useFetch(`https://book-app-backend-zeta.vercel.app/books/author/${author}`)

  return (
    <div>

      <h2>Books by Sheryl Sandberg</h2>

      <ul>
        {
          data?.map((book,index) => (

            <li key={index}>{book.title}</li>
          ))
        }
      </ul>

    </div>


  )

}
export default BookByAuthor;
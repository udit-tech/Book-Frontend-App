import useFetch from "../useFetch";

const BookTitle = ({ title }) => {

    const { data, loading, error } = useFetch(`https://book-app-backend-zeta.vercel.app/books/${title}`)

    return data ? (

        <div>

            <h2>{data.title}</h2>
            <p><b>Author :</b> {data.publishedYear}</p>
            <p><b>Genre :  </b>{data.genre.join(" ")}</p>

        </div>



    ) : (loading && <p>loading...</p>)
}



export default BookTitle;
import { useState } from "react"
import useFetch from "../useFetch" 

const Book = ()=>{

    const {data,loding,error}= useFetch("https://book-app-backend-eta.vercel.app/books")
    const [successMessage , setSuccessMessage]=useState("")

    const handleDelete= async(bookID)=>{

        try{

            const response = await fetch(`https://book-app-backend-eta.vercel.app/books/${bookID}`,

                {method :"DELETE"},
            )

            if(!response.ok){

                throw "Failed to delete book"
            }

            const data=await response.json()
            if(data){

                setSuccessMessage("Book Deleted Successfully")
                window.location.reload()
            }

        }catch(error){

            console.log(error)
        }

    }

    return(

        <div>
            <h2>All books</h2>
            <ul>
                {
                    data?.map((book,index)=>(

                        <li key={index}>{book.title} <button onClick={()=> handleDelete(book._id)}>Delete</button>
                        </li>
                    ))
                }
            </ul>

                <p>{successMessage}</p>
            

        </div>

    )
}

export default Book;
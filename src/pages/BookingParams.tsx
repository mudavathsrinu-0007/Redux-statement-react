import { useParams } from 'react-router-dom';

const BookingParams = () => {
    const  params = useParams();



  return (
    <>
    <div>BookingParams {params.id}</div>

    </>
  )
}

export default BookingParams
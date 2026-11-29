
import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

const Navbar = () => {
  const { readingList } = useReadingList();

  return (
    <nav>
      <Link to="/">Home</Link>

      {' | '}

      <Link to="/bookings">Book Space</Link>

      {' | '}

      <Link to="/login">Login</Link>

      {' | '}

      <Link to="/register">Register</Link>

      {' | '}

      <span>
        Reading List ({readingList.length})
      </span>
    </nav>
  );
};

export default Navbar;

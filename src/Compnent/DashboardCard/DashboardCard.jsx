import { FaUserFriends } from "react-icons/fa";
import './DashboardCard.css'
import { BsFillArchiveFill, BsFillGrid3X3GapFill, BsPeopleFill, BsFillBellFill } from 'react-icons/bs';

const cards = [
  {
    title: "PRODUCTS",
    value: 300,
    icon: <BsFillArchiveFill className="card_icon" />,
  },
  {
    title: "CATEGORIES",
    value: 12,
    icon: <BsFillGrid3X3GapFill className="card_icon" />,
  },
  {
    title: "CUSTOMERS",
    value: 33,
    icon: <BsPeopleFill className="card_icon" />,
  },
  {
    title: "ALERTS",
    value: 42,
    icon: <BsFillBellFill className="card_icon" />,
  },
];

function DashboardCard() {
  return (
    // <div className="card">
    //   <div className="card-header">
    //     <div>
    //       <p className="title">Active Users</p>
    //       <h2>8,549</h2>
    //     </div>

    //     <div className="icon">
    //       <FaUserFriends />
    //     </div>
    //   </div>

    //   <div className="card-body">
    //     <span className="growth">↗ +8.2%</span>
    //     <span className="text">vs last month</span>
    //   </div>

    //   <div className="progress">
    //     <div className="progress-fill"></div>
    //   </div>
    // </div>
    <div className="main-cards">
     {cards.map((card, index) => (
    <DashboardCard
      key={index}
      title={card.title}
      value={card.value}
      icon={card.icon}
    />
  ))}
</div>
  );
}

export default DashboardCard;
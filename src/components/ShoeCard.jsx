const ShoeCard = ({ shoe }) => {
  return (
    <div className="shoe-card">
      <img src={shoe.image} alt={shoe.title} className="shoe-image" />
    </div>
  );
};

export default ShoeCard;

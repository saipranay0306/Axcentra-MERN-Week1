const Card = ({ title, description, imageUrl }) => {
  return (
    <div style={{ border: '1px solid #ddd', borderRadius: '8px', width: '250px', margin: '10px', overflow: 'hidden', display: 'inline-block', textAlign: 'left' }}>
      <img src={imageUrl} alt={title} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
      <div style={{ padding: '15px' }}>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default Card;
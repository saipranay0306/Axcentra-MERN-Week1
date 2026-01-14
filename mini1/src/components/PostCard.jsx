const PostCard = ({ title, category, description }) => {
  return (
    <div style={{ 
      border: '1px solid #ddd', 
      borderRadius: '8px', 
      padding: '15px', 
      margin: '10px', 
      width: '280px',
      boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
    }}>
      <span style={{ fontSize: '0.8rem', color: 'blue', fontWeight: 'bold' }}>{category}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

export default PostCard;
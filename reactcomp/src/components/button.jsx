const Button = ({ label, onClick, color = '#61dafb' }) => {
  return (
    <button 
      onClick={onClick} 
      style={{ backgroundColor: color, color: 'black', padding: '10px 20px', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
    >
      {label}
    </button>
  );
};

export default Button;
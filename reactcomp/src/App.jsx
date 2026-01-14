import Header from './components/Header';
import Button from './components/Button';
import Card from './components/Card';
import Form from './components/Form';
import Footer from './components/Footer';

function App() {
  // Data for props
  const navLinks = [
    { label: 'Home', url: '#' },
    { label: 'About', url: '#' },
    { label: 'Projects', url: '#' }
  ];

  const handleFormSubmit = (data) => {
    alert(`Form submitted with: ${data}`);
  };

  const handleButtonClick = () => {
    console.log("Button component clicked!");
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      {/* 1. Header Component */}
      <Header title="React Practice" links={navLinks} />

      <main style={{ padding: '20px' }}>
        <h2>Assignment: 5 Reusable Components [cite: 19]</h2>
        
        {/* 2. Card Component */}
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
          <Card 
            title="Frontend Fundamentals" 
            description="Learning HTML, CSS, and React basics." 
            imageUrl="https://via.placeholder.com/250x150" 
          />
          <Card 
            title="MERN Stack" 
            description="Building full stack applications." 
            imageUrl="https://via.placeholder.com/250x150" 
          />
        </div>

        {/* 3. Form Component (uses State) */}
        <Form onSubmit={handleFormSubmit} />

        {/* 4. Button Component (uses Props/Events) */}
        <Button label="Console Log Test" onClick={handleButtonClick} color="#4CAF50" />
      </main>

      {/* 5. Footer Component */}
      <Footer year="2026" companyName="Axcentra Development" />
    </div>
  );
}

export default App;
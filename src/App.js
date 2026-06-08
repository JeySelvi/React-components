import Header from './Header';
import Footer from './Footer';
import Card from './Card';
import Form from './Form';

export default function App() {
  // Array of data for dynamic rendering
  const projects = [
    { id: 1, title: "Healthcare monitoring dashboard", desc: "A hardware based healthcare monitoring system." },
    { id: 2, title: "Civic issue resolution platform", desc: "Webpage that enables citizens to report and track issues." },
  ];

  return (
    <div>
      <Header title="My React Sandbox" />
      
      <main style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
        <h2>Dynamic Components</h2>
        
        {/* Dynamic Rendering: Mapping over the array */}
        <div>
          {projects.map(project => (
            <Card 
              key={project.id} 
              title={project.title} 
              description={project.desc} 
            />
          ))}
        </div>

        <Form />
      </main>

      <Footer />
    </div>
  );
}
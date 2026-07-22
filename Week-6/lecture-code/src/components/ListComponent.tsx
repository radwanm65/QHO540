export default function ListComponent() {
    const modules = ["WAD", "OODD", "MAD", "Databases"];
    const modulesList = modules.map(module => 
          <li key={module}>{module} <button >Enrol</button></li>
    );
    return <ul>{modulesList}</ul>;
}
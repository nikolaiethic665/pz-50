import WelcomeMessage from "./components/WelcomeMessage.jsx";
import FooterNote from "./components/FooterNote.jsx";

const studentName = "Николай";
const courseName = "основы веб-разработки";
export default function App() {
  return <main className="shell">
    <p className="eyebrow">React / начало</p>
    <h1>Мой первый React-проект</h1>
    <p className="lead">Меня зовут {studentName}. Я изучаю {courseName}.</p>
    <section className="panel">
      <h2>Изучаемые технологии</h2>
      <ul>
        <li>HTML</li>
        <li>CSS</li>
        <li>React</li>
      </ul>
      <WelcomeMessage />
    </section>
    <FooterNote />
  </main>;
}

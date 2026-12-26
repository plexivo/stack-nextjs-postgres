import { list, ready } from '../lib/db';
import { addTask, toggleTask } from './actions';

// Read from the database on every visit, never at build time.
export const dynamic = 'force-dynamic';

export default async function Home() {
  let tasks;
  try {
    await ready();
    tasks = await list();
  } catch (error) {
    console.error('database not ready:', error.message);
    return (
      <>
        <meta httpEquiv="refresh" content="5" />
        <h1>Almost there.</h1>
        <p>Connecting your database. This page refreshes by itself.</p>
      </>
    );
  }
  return (
    <>
      <h1>Your app is live.</h1>
      <p>Add a task. It is saved in your own database.</p>
      <form action={addTask}>
        <input name="title" maxLength={200} placeholder="What needs doing?" aria-label="New task" required />
        <button>Add</button>
      </form>
      <ul>
        {tasks.map((task) => (
          <li key={task.id} className={task.done ? 'done' : undefined}>
            <form action={toggleTask}>
              <input type="hidden" name="id" value={task.id} />
              <button>{task.title}</button>
            </form>
          </li>
        ))}
      </ul>
    </>
  );
}

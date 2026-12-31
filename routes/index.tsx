import TaskItem from "../components/TaskItem";

export default function Home() {
  return (
    <div className="">
      <h1 className="text-2xl font-bold">What shall we do today, sir?</h1>
      <TaskItem
        task="Finish project"
        description="Complete the final project for the course"
        dueDate="2024-06-30"
        status="In Progress"
        attachments="project.zip"
      />
      <TaskItem
        task="Start new project"
        description="Begin the initial phase of the new project"
        dueDate="2024-07-15"
        status="Not Started"
      />
      <TaskItem
        task="Review project"
        description="Go through the completed project and make necessary revisions"
        attachments="review.zip"
      />
    </div>
  );
}

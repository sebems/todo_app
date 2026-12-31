import { useState } from "react";

function TaskDetails(props){
    return (
        <div className="mt-2">
            {props.dueDate ? <p>{props.dueDate}</p> : null}
            {props.status ? <p>{props.status}</p> : null}
            {props.attachments ? <p>{props.attachments}</p> : null}
        </div>
    );
}

export default function TaskItem(props) {
    let [showDetails, setShowDetails] = useState(false);

  return (
    <div className="bg-blue-300 mb-0.5 p-4 rounded-lg w-3xl">
        <h4 className="font-bold text-lg">{props.task}</h4>
        <hr/>
        <p className="italic">{props.description}</p>
        <button className="mt-2 bg-blue-500 text-white px-4 py-2 rounded"
            onClick={() => setShowDetails(!showDetails)}>Details</button>
            {showDetails && (
                <TaskDetails
                    dueDate={props.dueDate}
                    status={props.status}
                    attachments={props.attachments}
                />
            )
        }
    </div>
  );
}

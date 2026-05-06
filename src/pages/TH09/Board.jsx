import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { STATUS } from "./data";

const priorityLabel = { high: "Cao", medium: "Trung bình", low: "Thấp" };

export default function Board({ tasks, setTasks }) {
  const onDragEnd = (result) => {
    if (!result.destination) return;

    const updated = tasks.map((t) =>
      t.id === parseInt(result.draggableId, 10)
        ? { ...t, status: result.destination.droppableId }
        : t
    );

    setTasks(updated);
  };

  return (
    <div style={{ marginTop: 20 }}>
      <h2>Kanban Board</h2>
      <DragDropContext onDragEnd={onDragEnd}>
        <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
          {STATUS.map((col) => (
            <Droppable droppableId={col.id} key={col.id}>
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  style={{
                    width: 280,
                    minHeight: 320,
                    background: "#fafafa",
                    border: "1px solid #e8e8e8",
                    borderRadius: 8,
                    padding: 12,
                  }}
                >
                  <h3 style={{ marginBottom: 12 }}>{col.title}</h3>

                  {tasks
                    .filter((t) => t.status === col.id)
                    .map((task, i) => (
                      <Draggable
                        draggableId={task.id.toString()}
                        index={i}
                        key={task.id}
                      >
                        {(p, snapshot) => (
                          <div
                            ref={p.innerRef}
                            {...p.draggableProps}
                            {...p.dragHandleProps}
                            style={{
                              userSelect: "none",
                              background: snapshot.isDragging ? "#e6f7ff" : "#fff",
                              border: "1px solid #d9d9d9",
                              borderRadius: 6,
                              marginBottom: 10,
                              padding: 12,
                              boxShadow: snapshot.isDragging
                                ? "0 4px 12px rgba(0,0,0,0.08)"
                                : "none",
                              ...p.draggableProps.style,
                            }}
                          >
                            <div style={{ fontWeight: 600 }}>{task.name}</div>
                            {task.priority ? (
                              <div style={{ marginTop: 6, color: "#595959" }}>
                                Ưu tiên: {priorityLabel[task.priority] || task.priority}
                              </div>
                            ) : null}
                          </div>
                        )}
                      </Draggable>
                    ))}

                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
}

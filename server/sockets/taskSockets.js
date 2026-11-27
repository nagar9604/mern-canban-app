module.exports = (io) => {
  io.on('connection', (socket) => {

    // User jab Board open kare, tab wo us Board ke room mein join karega
    socket.on('join_board', (boardId) => {
      socket.join(boardId);
    });

    // User jab Board se bahar jaye
    socket.on('leave_board', (boardId) => {
      socket.leave(boardId);
    });

    // Drag-and-drop or status change event
    socket.on('task_moved', ({ boardId, task }) => {
      // Room ke baaki sabhi users ko notify karo (except sender)
      socket.to(boardId).emit('task_updated', task);
    });

    // Naya task add hone par
    socket.on('task_created', ({ boardId, task }) => {
      socket.to(boardId).emit('task_added', task);
    });

    socket.on('disconnect', () => {
      // User disconnected
    });
  });
};
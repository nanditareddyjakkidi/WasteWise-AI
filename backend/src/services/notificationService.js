let ioRef = null;

export const setSocket = (io) => {
  ioRef = io;
};

export const emitAlert = (payload) => {
  if (ioRef) {
    ioRef.emit('alert', payload);
  }
};

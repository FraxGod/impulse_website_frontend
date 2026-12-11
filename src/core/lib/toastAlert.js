import toast from 'react-hot-toast';

export function toastAlert(
  errorType,
  message,
  id,
  position = 'TOP_RIGHT' // TOP_RIGHT, TOP_CENTER, etc.
) {
  // Map positions to react-hot-toast's format
  const positionMap = {
    TOP_RIGHT: 'top-right',
    TOP_CENTER: 'top-center',
    TOP_LEFT: 'top-left',
    BOTTOM_RIGHT: 'bottom-right',
    BOTTOM_CENTER: 'bottom-center',
    BOTTOM_LEFT: 'bottom-left',
  };

  const toastOptions = {
    duration: 2000,
    id,
    position: positionMap[position] || 'top-right',
  };

  switch (errorType) {
    case 'error':
      toast.error(message, toastOptions);
      break;
    case 'success':
      toast.success(message, toastOptions);
      break;
    case 'warning':
      toast.custom((t) => (
        <div
          className={`${
            t.visible ? 'animate-enter' : 'animate-leave'
          } bg-orange-500 text-white px-4 py-2 rounded-md shadow-lg`}
        >
          {message}
        </div>
      ), toastOptions);
      break;
    default:
      toast(message, toastOptions);
  }
}
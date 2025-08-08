const LoadingDots = ({ text }: { text: string }) => {
  return (
    <div className="flex gap-3 items-center justify-center">
      <div className="flex gap-2 justify-center items-center h-full">
        <span className="w-2 h-2 bg-gray-950 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
        <span className="w-3 h-3 bg-gray-950 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
        <span className="w-4 h-4 bg-gray-950 rounded-full animate-bounce"></span>
      </div>
      <p>{text}</p>
      <div className="flex flex-row-reverse gap-2 justify-center items-center h-full">
        <span className="w-2 h-2 bg-gray-950 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
        <span className="w-3 h-3 bg-gray-950 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
        <span className="w-4 h-4 bg-gray-950 rounded-full animate-bounce"></span>
      </div>
    </div>
  );
};

export default LoadingDots;

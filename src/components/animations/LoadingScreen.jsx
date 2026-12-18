const LoadingScreen = () => {

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-center items-center bg-transparent"
    >
      <div className="flex items-center space-x-2">
        <p className="text-lg font-semibold">Loading</p>
      </div>
    </div>
  );
};

export default LoadingScreen;

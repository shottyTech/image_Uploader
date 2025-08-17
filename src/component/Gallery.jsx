

export const Gallery = ({imageUploaded}) => {
    // The Gallery component receives the uploaded images as props
    const handlePrint = () => {
        window.print();
    };
  return (
    <div className="max-w-4xl mx-auto mt-8 p-6 bg-white rounded-lg shadow-md ">
        <div className="flex justify-between items-center mb-4 no-print">
            <button onClick={handlePrint} className="mb-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"> 
        Print
      </button>
            <button onClick={() => window.history.back()} className="mb-4 px-4 py-2 bg-gray-300 text-black rounded-lg hover:bg-gray-400">
        Go Back
      </button>
        </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 printable-gallery"> 
        {imageUploaded.map((image, index) => (
          <div key={index} className="relative">
            <img src={image.url} alt={`Uploaded ${index}`} className="w-full h-48 object-cover rounded-lg mb-2" />
            <p className="text-lg text-bold text-center text-gray-600">{image.description || ''}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

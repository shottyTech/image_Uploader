import React, { useState } from 'react'
import { Link } from 'react-router-dom';

const FileUpload = ({ onImageUploaded }) => {
    const [image, setImage] = useState('');
    const [description, setDescription] = useState("");

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        const newImages = files.map(file => {
            return {
                file: file,
                url: URL.createObjectURL(file),
                description: ''
            };
        });
        setImage(prevImages => [...prevImages, ...newImages]);

    }
    const handleDescriptionChange = (index, value) => {
        setDescription(prevDescriptions => {
            const newDescriptions = [...prevDescriptions];
            newDescriptions[index] = value;
            return newDescriptions;
        });
    }
    const handleSubmit = () => {
        const uploadedImages = image.map((img, index) => ({
            file: img.file,
            description: description[index] || '',
            url: img.url
        }));
        onImageUploaded(uploadedImages);
        setImage([]);
        setDescription({});
        alert("Images uploaded successfully!");
    }
    return (

        <div className=" max-w-2xl mx-auto mt-48 p-6 bg-white rounded-lg shadow-md flex flex-col items-center  border border-gray-400">
            <h2 className="text-4xl font-bold text-center">Upload Your Image</h2>
            <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageChange}
                className="mt-4 p-4 border border-gray-300 rounded-lg w-full"
            />
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4 mt-4'>
                {image && image.map((img, index) => (
                    <div key={index} className="relative">
                        <img src={img.url} alt="Uploaded" className="w-full h-48 object-cover rounded-lg mb-2" />
                        <textarea
                            placeholder='Enter Description'
                            value={description[index] || ''}
                            onChange={(e) => handleDescriptionChange(index, e.target.value)}
                            className="w-full h-16 p-2 border border-gray-300 rounded-lg text-bold resize-none"
                        />
                        <button 
                            onClick={() => {
                                setImage(prevImages => prevImages.filter((_, i) => i !== index));
                                setDescription(prevDescriptions => {
                                    const newDescriptions = [...prevDescriptions];
                                    newDescriptions[index] = '';
                                    return newDescriptions;
                                });
                            }}
                        className='bg-red-700 text-white  text-xl py-2 px-6 w-full'>        
                            Remove
                        </button>
                       
                    </div>
                ))}
            </div>
            {image.length > 0 && (
                <button
                    onClick={handleSubmit}>Upload Images</button>)}
            <div className="bg-blue-500 text-white px-4 py-2 rounded-lg mt-4 w-full text-center hover:bg-blue-600 transition-colors">
                <Link to={'/gallery'}><button className='text-2xl font-bold'>Visit Gallery</button></Link>
            </div>
        </div>
    )
}

export default FileUpload
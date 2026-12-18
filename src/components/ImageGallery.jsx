import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";

const images = Object.entries(
  import.meta.glob('../assets/hobbies/*.{webp,gif,png,jpg,jpeg}', {
    eager: true,
    import: 'default',
  })
)
  .sort(([firstPath], [secondPath]) =>
    firstPath.localeCompare(secondPath, undefined, { numeric: true })
  )
  .map(([path, url]) => ({
    id: path.split('/').pop(),
    url,
  }));

const ImageGallery = () => {
  return (
    <div className="flex justify-center items-center min-h-screen py-20 px-16">
      <div className="w-full max-w-7xl">
        <ResponsiveMasonry
          columnsCountBreakPoints={{ 350: 1, 750: 2, 900: 3 }}
        >
          <Masonry gutter="16px">
            {images.map((image) => (
              <div key={image.id} className="flex justify-center items-center">
                <img
                  src={image.url}
                  className="block rounded-lg object-cover"
                  alt={`Gallery illustration ${image.id}`}
                  style={{ width: '100%', height: 'auto' }}
                />
              </div>
            ))}
          </Masonry>
        </ResponsiveMasonry>
      </div>
    </div>
  );
};

export default ImageGallery;

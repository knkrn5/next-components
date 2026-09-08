import Image from "next/image";


type PhotoCollageProps = { src: string; span: 'large' | 'tall' | 'wide' | 'normal'; rotate?: number; alt?: string }[];

const PhotoCollage1 = ({ images }: { images: PhotoCollageProps }) => {
    const spanClasses = {
        large: 'col-span-2 row-span-2',
        tall: 'col-span-1 row-span-2',
        wide: 'col-span-2 row-span-1',
        normal: 'col-span-1 row-span-1',
    };

    return (
        <div className="grid grid-cols-4 grid-rows-4 gap-1.5 max-w-2xl mx-auto" style={{ gridAutoRows: '90px' }}>
            {images.map((img, i) => (
                <div
                    key={i}
                    className={`overflow-hidden rounded-md ${spanClasses[img.span || 'normal']}`}
                    style={{ transform: `rotate(${img.rotate ?? 0}deg)` }}
                >
                    <img
                        src={img.src}
                        alt={img.alt || ''}
                        className="w-full h-full object-cover"
                    />
                </div>
            ))}
        </div>
    );
};

export default PhotoCollage1;
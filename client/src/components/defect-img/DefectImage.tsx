import Image from 'next/image'

interface DefectImageProps {
	path: string | null
}

const DefectImage = ({ path }: DefectImageProps) => {
	if (!path) {
		return <span>Изображения нет</span>
	}
	const getPath = (path: string) => {
		return `http://localhost:5000${path}`
	}
	return (
		<img
			src={getPath(path)}
			width={100}
			height={100}
			className="rounded-lg object-cover"
			alt="картинка"
		/>
	)
}

export default DefectImage

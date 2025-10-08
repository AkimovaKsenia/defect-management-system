'use client'
import Skeleton, { SkeletonProps, SkeletonTheme } from 'react-loading-skeleton'
import cn from 'classnames'
import 'react-loading-skeleton/dist/skeleton.css'
const Sceleton = ({ className, ...rest }: SkeletonProps) => {
	return (
		<SkeletonTheme
			baseColor="#1f2125" // тёмно-серый фон
			highlightColor="#292A2E" // светлый серый градиент
			// baseColor="#5B21B6" // фиолетовый (indigo-700)
			// highlightColor="#3B82F6" // синий (blue-500)
		>
			<Skeleton {...rest} className={cn('rounded-lg ', className)} />
		</SkeletonTheme>
	)
}

export default Sceleton

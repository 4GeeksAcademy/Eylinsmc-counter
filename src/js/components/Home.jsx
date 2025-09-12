export const SecondsCounter = (props) => {

	const { crono } = props

	return(
		<div className='clock'>
				<div className='box1'><i className="far fa-clock"></i></div>
				<div className='box'>{Math.floor((crono / 100000) % 10)}</div>
				<div className='box'>{Math.floor((crono / 10000) % 10)}</div>
				<div className='box'>{Math.floor((crono / 1000) % 10)}</div>
				<div className='box'>{Math.floor((crono /100) % 10)}</div>
				<div className='box'>{Math.floor((crono / 10) % 10)}</div>
				<div className='box'>{Math.floor((crono / 1) % 10)}</div>
		</div>
	)
};

export default SecondsCounter;
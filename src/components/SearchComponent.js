import React from 'react';

function SearchComponent({ searchCourse, courseSearchUserFunction }) {
	return (
		<header className="App-header">
			<h1>HAWA'S SHOPPING CART</h1>
			<div className="search-bar">
				<input
					type="text"
					placeholder="Search for hawa Products..."
					value={searchCourse}
					onChange={courseSearchUserFunction}
				/>
			</div>
		</header>
	);
}

export default SearchComponent;
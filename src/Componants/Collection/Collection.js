import React from 'react';
import CollectionChaild from './CollectionChaild';
import Data from '../FakeData.json'
const Collection = () => {
    const products = Data;
    return (
       <div className='px-3 py-7 bg-slate-100'>
        <h1 className='sm:text-2xl  font-bold font-mono'>All Collection</h1>

         <div className='grid  grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-5'>
            {
               products.map(pd => <CollectionChaild key={pd.id} products={pd} />)
            }
        </div>
       </div>
    );
};

export default Collection;
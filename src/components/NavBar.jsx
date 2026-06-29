import React from 'react';
import {Button} from '@/components/ui/button'

const NavBar = () => {
    return (
        <div className='bg-amber-700 h-[2rem] fixed w-full top-0 left-0 flex justify-between'>
            <h1>ParkFlow</h1>
            <Button>Run</Button>
        </div>
    );
};

export default NavBar;
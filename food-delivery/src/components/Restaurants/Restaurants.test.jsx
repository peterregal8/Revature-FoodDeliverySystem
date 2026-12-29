import { cleanup, render, screen } from '@testing-library/react';
import { describe, test, expect, afterEach } from '@jest/globals';
import Restaurants from './Restaurants';

afterEach(cleanup);

describe('Restaurant Component Testing', () => {
    test('Should display Restaurants heading', () => {
        render(<Restaurants/>);
        const heading = screen.getByRole('heading', { name: 'Restaurants List'});
    })
})
/**
 * External dependencies
 */
import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';

/**
 * Local dependencies
 */
import NumericControl from '../../components/numeric-control';

describe( 'NumericControl', () => {
	it( 'should render with accessible numeric text input defaults', () => {
		render( <NumericControl value="123" onChange={ () => {} } /> );

		const input = screen.getByRole( 'textbox' );
		expect( input.getAttribute( 'type' ) ).toBe( 'text' );
		expect( input.getAttribute( 'inputmode' ) ).toBe( 'numeric' );
		expect( input.getAttribute( 'autocomplete' ) ).toBe( 'off' );
		expect( input.getAttribute( 'pattern' ) ).toBe( '[0-9 ]*' );
		expect( input.getAttribute( 'title' ) ).toBe( 'Only numbers and spaces are allowed' );
		expect( input.value ).toBe( '123' );
	} );

	it( 'should pass value, event, index, and ref to onChange and onKeyDown', () => {
		const onChange = vi.fn();
		const onKeyDown = vi.fn();

		render(
			<NumericControl
				value="1"
				index={ 2 }
				maxLength="1"
				required
				onChange={ onChange }
				onKeyDown={ onKeyDown }
			/>
		);

		const input = screen.getByRole( 'textbox' );
		fireEvent.change( input, { target: { value: '9' } } );
		fireEvent.keyDown( input, { key: 'Backspace' } );

		expect( onChange ).toHaveBeenCalledTimes( 1 );
		expect( onChange.mock.calls[ 0 ][ 0 ] ).toBe( '9' );
		expect( onChange.mock.calls[ 0 ][ 2 ] ).toBe( 2 );
		expect( onChange.mock.calls[ 0 ][ 3 ].current ).toBe( input );

		expect( onKeyDown ).toHaveBeenCalledTimes( 1 );
		expect( onKeyDown.mock.calls[ 0 ][ 0 ] ).toBe( '1' );
		expect( onKeyDown.mock.calls[ 0 ][ 2 ] ).toBe( 2 );
		expect( onKeyDown.mock.calls[ 0 ][ 3 ].current ).toBe( input );
	} );
} );

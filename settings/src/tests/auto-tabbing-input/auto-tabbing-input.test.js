/**
 * External dependencies
 */
import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';

/**
 * Local dependencies
 */
import AutoTabbingInput from '../../components/auto-tabbing-input';

describe( 'AutoTabbingInput', () => {
	it( 'should move focus forward on input and backward on empty Backspace', () => {
		const setInputs = vi.fn();
		const setError = vi.fn();

		render(
			<AutoTabbingInput
				inputs={ [ '', '', '' ] }
				setInputs={ setInputs }
				error=""
				setError={ setError }
			/>
		);

		const textboxes = screen.getAllByRole( 'textbox' );
		expect( textboxes ).toHaveLength( 3 );

		fireEvent.change( textboxes[ 0 ], { target: { value: '4' } } );
		expect( setInputs ).toHaveBeenCalledTimes( 1 );
		expect( document.activeElement ).toBe( textboxes[ 1 ] );

		fireEvent.keyDown( textboxes[ 1 ], { key: 'Backspace' } );
		expect( document.activeElement ).toBe( textboxes[ 0 ] );
	} );

	it( 'should update all inputs when pasting a matching numeric code', () => {
		const setInputs = vi.fn();
		const setError = vi.fn();

		const { container } = render(
			<AutoTabbingInput
				inputs={ [ '', '', '', '' ] }
				setInputs={ setInputs }
				error=""
				setError={ setError }
			/>
		);

		const wrapper = container.querySelector( '.wporg-2fa__auto-tabbing-input' );
		fireEvent.paste( wrapper, {
			clipboardData: {
				getData: () => '12-34',
			},
		} );

		expect( setInputs ).toHaveBeenCalledWith( [ '1', '2', '3', '4' ] );
		expect( setError ).not.toHaveBeenCalled();
	} );

	it( 'should set an error when pasting a code of the wrong length', () => {
		const setInputs = vi.fn();
		const setError = vi.fn();

		const { container } = render(
			<AutoTabbingInput
				inputs={ [ '', '', '', '' ] }
				setInputs={ setInputs }
				error="Wrong length"
				setError={ setError }
			/>
		);

		const wrapper = container.querySelector( '.wporg-2fa__auto-tabbing-input' );
		expect( wrapper.classList.contains( 'is-error' ) ).toBe( true );

		fireEvent.paste( wrapper, {
			clipboardData: {
				getData: () => '123',
			},
		} );

		expect( setInputs ).not.toHaveBeenCalled();
		expect( setError ).toHaveBeenCalledWith( 'The code you pasted is not the correct length.' );
	} );
} );

import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { decrement, increment, incrementByAmount, selectCounter } from "@/features/counter/counterSlice";

export function HomePage() {
  const dispatch = useAppDispatch();
  const counter = useAppSelector(selectCounter);

  return (
    <section className="card">
      <h2>Home</h2>
      <p>Redux Toolkit state is preconfigured. Use this page as your starter feature pattern.</p>

      <div className="counter-row">
        <button type="button" onClick={() => dispatch(decrement())}>
          -
        </button>
        <strong>{counter}</strong>
        <button type="button" onClick={() => dispatch(increment())}>
          +
        </button>
        <button type="button" onClick={() => dispatch(incrementByAmount(5))}>
          +5
        </button>
      </div>
    </section>
  );
}

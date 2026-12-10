function GreatGrandChild(props) {
  return (
    <div className="p-10 bg-yellow-200">
      <p>Nilai count di GreatGrandChild dari GrandChild: {props.count}</p>
    </div>
  );
}

export default GreatGrandChild;
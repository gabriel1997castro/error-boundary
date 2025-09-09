import type { Inventory } from "../types/Inventory";

interface InventoryTable {
  data: Inventory[];
}

export const InventoryTable = ({ data }: InventoryTable) => {
  return (
    <div>
      <table>
        <caption>Inventory table</caption>
        <thead>
          <tr>
            <th>Id</th>
            <th>Description</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr>
              <td>{item.id}</td>
              <td>{item.description}</td>
              <td>{item.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

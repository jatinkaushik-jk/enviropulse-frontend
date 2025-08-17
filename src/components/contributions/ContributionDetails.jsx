import { Table } from "@mantine/core";
import { useContext, useEffect, useState } from "react";
import { UserContext } from "../context/UserContext";

const ContributionDetails = () => {

  const { userData } = useContext(UserContext)

  const [contriDetails, setContriDetails] = useState({
    username: userData ? userData.name : "",
    taskCount: userData ? userData.tasks.filter((el) => el.completed === true).length : 0,
    points: userData ? userData.earnedPoints : 0,
    rewards: userData ? userData.rewards.length : 0,
  });

  useEffect(() => {

    if (userData) {
      setContriDetails((prevData) => ({ ...prevData, username: userData.name, taskCount: userData.tasks.filter((el) => el.completed === true).length, points: userData.earnedPoints, rewards: userData.rewards.length }));
    }
  }, [userData]);

  return (
    <Table withRowBorders={false} horizontalSpacing="md">
      <Table.Tbody className="font-semibold text-md sm:text-lg text-nowrap" style={{ lineHeight: "1rem" }}>
        <Table.Tr>
          <Table.Td>Name</Table.Td>
          <Table.Td>:</Table.Td>
          <Table.Td className="font-normal">{contriDetails.username}</Table.Td>
        </Table.Tr>
        <Table.Tr>
          <Table.Td>Task Completed</Table.Td>
          <Table.Td>:</Table.Td>
          <Table.Td className="font-normal">{contriDetails.taskCount}</Table.Td>
        </Table.Tr>
        <Table.Tr>
          <Table.Td>Total Points</Table.Td>
          <Table.Td>:</Table.Td>
          <Table.Td className="font-normal">{contriDetails.points}</Table.Td>
        </Table.Tr>
        <Table.Tr>
          <Table.Td>Rewards</Table.Td>
          <Table.Td>:</Table.Td>
          <Table.Td className="font-normal">{contriDetails.rewards}</Table.Td>
        </Table.Tr>
      </Table.Tbody>
    </Table>
  )
}

export default ContributionDetails;
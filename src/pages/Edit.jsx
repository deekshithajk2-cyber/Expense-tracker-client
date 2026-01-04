import { Box, Button, FormControl, InputLabel, MenuItem, Paper, Select, TextField, Typography } from '@mui/material'
import React, { use, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import axios from 'axios';
import { toast } from 'react-toastify';
import { userEffects } from 'react';
import { baseUrl } from '../api';

export default function Edit() {
    //const params = useParams();
    //console.log(params.id);
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: "",
        amount: 0,
        category: "",
    });
    const [isloading, setIsloading] = useState(false);
    const fetchSingleExpense = async () => {
        ;
        try {
            const res = await axios.get(`${baseUrl}/api/expense/view/${id}`);
            //console.log(res.data);
            if (res.data.success) {
                setFormData(res.data.expenseDetails);
            } else {
                toast.error(res.data.message);
            }
        } catch (error) {
            console.log(error)
        }
    };
    useEffect(() => {
        fetchSingleExpense();
    }, [])
    //console.log(formData);
    const handleSubmit = async () => {
        //console.log(formData);
        setIsloading(true);
        try {
            const res = await axios.put(`${baseUrl}/api/expense/edit/${id}`,
                formData
            );
            //console.log(res);
            if (res.data.success) {
                toast.success(res.data.message);
                setTimeout(() => {
                    navigate("/");

                }, 2000);
            } else {
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
        } finally {
            setTimeout(() => {
                setIsloading(false);
            }, 2000);
        }
    };
    return (
        <Box>
            <Box sx={{ textAlign: "center" }}>
                <Typography variant='h4'>Add Expense Details</Typography>
            </Box>
            <Box sx={{
                p: 4, display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
            }}>
                <Paper sx={{ width: "70%", p: 3 }}>
                    <TextField
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        fullWidth label="Enter expense title" placeholder='enter expense title here'
                        sx={{ mb: 2 }}
                    />
                    <TextField
                        value={formData.amount}
                        fullWidth
                        onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                        label="Enter expense amount" placeholder='enter expense amount here'
                        sx={{ mb: 2 }}
                    />
                    <FormControl fullWidth>
                        <InputLabel id="demo-simple-select-label">Select Expense Category</InputLabel>
                        <Select
                            value={formData.category}
                            labelId="demo-simple-select-label"
                            id="demo-simple-select"
                            //value={age}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            label="Select Expense Category"
                            //onChange={handleChange}
                            sx={{ mb: 2 }}
                        >
                            <MenuItem value={"Transport"}>Transport</MenuItem>
                            <MenuItem value={"food"}>food</MenuItem>
                            <MenuItem value={"other"}>other</MenuItem>
                        </Select>
                    </FormControl>
                    <Button
                        onClick={handleSubmit}
                        sx={{ mb: 1 }} fullWidth
                        variant="contained"
                        loading={isloading}
                    >Submit</Button>
                    <Button component={Link} to={"/"} sx={{ mb: 1 }} fullWidth variant="outlined" color="secoundary" >View Details</Button>
                </Paper>
            </Box>
        </Box>
    )
}

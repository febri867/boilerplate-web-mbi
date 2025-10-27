import {
    Box,
    Typography,
    Paper,
    IconButton,
    TextField,
    InputAdornment,
    Button,
    BottomNavigation,
    BottomNavigationAction,
} from "@mui/material";
import {
    Search,
    Add,
    ReceiptLong,
    SwapHoriz,
    ShoppingCart,
    QrCode,
    AccountBalanceWallet,
} from "@mui/icons-material";
import { useState } from "react";

export default function AccountPage() {
    const [value, setValue] = useState(0);

    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                background: "linear-gradient(to bottom, #b58d74, #3c2e37)",
                color: "#fff",
            }}
        >
            {/* Top Content */}
            <Box sx={{ p: 2 }}>
                {/* Search Bar */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}
                >
                    <IconButton sx={{ color: "#fff" }}>
                        <span style={{ fontSize: 24 }}>☰</span>
                    </IconButton>
                    <TextField
                        placeholder="Cari ..."
                        variant="outlined"
                        size="small"
                        sx={{
                            flex: 1,
                            mx: 2,
                            bgcolor: "rgba(255,255,255,0.2)",
                            borderRadius: 2,
                            "& .MuiOutlinedInput-notchedOutline": {
                                border: "none",
                            },
                            "& input": { color: "#fff" },
                        }}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search sx={{ color: "#fff" }} />
                                </InputAdornment>
                            ),
                        }}
                    />
                    <Typography variant="caption" sx={{ textAlign: "right" }}>
                        MY PORTFOLIO
                    </Typography>
                </Box>

                {/* Account Summary */}
                <Box textAlign="center" mt={4}>
                    <Typography variant="body1" fontWeight={500}>
                        REKENING
                    </Typography>
                    <Typography
                        variant="h5"
                        fontWeight={700}
                        sx={{ mt: 1, letterSpacing: 1 }}
                    >
                        IDR 2.091.240.701.00
                    </Typography>

                    {/* Pagination Indicator */}
                    <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
                        {[0, 1, 2, 3, 4].map((i) => (
                            <Box
                                key={i}
                                sx={{
                                    width: 10,
                                    height: 10,
                                    mx: 0.5,
                                    borderRadius: "50%",
                                    bgcolor: i === 0 ? "#f6c844" : "rgba(255,255,255,0.4)",
                                }}
                            />
                        ))}
                    </Box>

                    {/* Floating Add Button */}
                    <IconButton
                        sx={{
                            bgcolor: "#f6c844",
                            color: "#000",
                            mt: 2,
                            "&:hover": { bgcolor: "#e5b731" },
                        }}
                    >
                        <Add />
                    </IconButton>
                </Box>

                {/* Info Card */}
                <Paper
                    elevation={0}
                    sx={{
                        mt: 3,
                        p: 2,
                        borderRadius: 2,
                        bgcolor: "#4db6ac",
                        color: "#fff",
                        textAlign: "center",
                    }}
                >
                    Anda berkesempatan untuk pengajuan kembali Maybank KTA.{" "}
                    <b>Klik di sini untuk mengajukan!</b>
                </Paper>

                {/* Account List */}
                <Box mt={3}>
                    {[
                        { name: "Tabungan U", number: "1234123456", balance: "2,000,050,482.00" },
                        { name: "Payroll Karyawan MBI iB", number: "2234123466", balance: "60,918,301.00" },
                        { name: "Tabungan Maksi", number: "2234123467", balance: "30,271,918.00" },
                    ].map((acc) => (
                        <Box
                            key={acc.number}
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                py: 1.5,
                                borderBottom: "1px solid rgba(255,255,255,0.2)",
                            }}
                        >
                            <Box>
                                <Typography fontWeight={600}>{acc.name}</Typography>
                                <Typography variant="body2" color="rgba(255,255,255,0.7)">
                                    {acc.number}
                                </Typography>
                            </Box>
                            <Typography fontWeight={600}>
                                IDR {acc.balance}
                            </Typography>
                        </Box>
                    ))}
                </Box>
            </Box>

            {/* Bottom Navigation */}
            <BottomNavigation
                showLabels
                value={value}
                onChange={(e, newValue) => setValue(newValue)}
                sx={{
                    bgcolor: "rgba(0,0,0,0.3)",
                    backdropFilter: "blur(10px)",
                    borderTop: "1px solid rgba(255,255,255,0.1)",
                }}
            >
                <BottomNavigationAction
                    label="REKENING"
                    icon={<AccountBalanceWallet />}
                    sx={{
                        color: value === 0 ? "#f6c844" : "#fff",
                    }}
                />
                <BottomNavigationAction
                    label="BAYAR TAGIHAN"
                    icon={<ReceiptLong />}
                    sx={{ color: "#fff" }}
                />
                <BottomNavigationAction
                    label="TRANSFER"
                    icon={<SwapHoriz />}
                    sx={{ color: "#fff" }}
                />
                <BottomNavigationAction
                    label="PEMBELIAN"
                    icon={<ShoppingCart />}
                    sx={{ color: "#fff" }}
                />
                <BottomNavigationAction
                    label="SCAN QR"
                    icon={<QrCode />}
                    sx={{ color: "#fff" }}
                />
            </BottomNavigation>
        </Box>
    );
}
